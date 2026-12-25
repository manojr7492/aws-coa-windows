# SqlSource

A source query behind some of the answer's rows.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | Identifier referenced by rows and citations, for example &#x60;sql:1&#x60;. | 
**kind** | [**SqlSourceKind**](SqlSourceKind.md) |  | 
**query** | **str** | The SQL or SPARQL text. Returned only when &#x60;includeDebugInfo&#x60; is honoured for the caller. | [optional] 
**data_source_id** | **str** | The data source the query ran against, when it ran against exactly one known source (a governed metric, or a graph-source SPARQL query). Absent for SQL that the writer composes across the namespace&#39;s sources. | [optional] 

## Example

```python
from coa_data_layer_server.models.sql_source import SqlSource

# TODO update the JSON string below
json = "{}"
# create an instance of SqlSource from a JSON string
sql_source_instance = SqlSource.from_json(json)
# print the JSON string representation of the object
print(SqlSource.to_json())

# convert the object into a dict
sql_source_dict = sql_source_instance.to_dict()
# create an instance of SqlSource from a dict
sql_source_from_dict = SqlSource.from_dict(sql_source_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


