# RunSparqlQueryResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**columns** | **List[str]** | Column names; &#x60;result&#x60; for &#x60;ASK&#x60;. | 
**rows** | **List[List[object]]** | At most 1,000 rows of plain values, in column order. | 
**row_count** | **float** | Rows returned. | 
**truncated** | **bool** | True when the query had more rows than were returned. | 
**executed_sql** | **str** | The SQL that ran, as the engine ran it: after the firewall, source qualification and the executor&#39;s row cap, which asks for more rows than are returned to tell whether there were more. Only for a caller who may see the source schema (&#x60;viewSource&#x60; on the namespace), as with the SQL that &#x60;includeDebugInfo&#x60; returns. Withheld when that cannot be evaluated. | [optional] 

## Example

```python
from coa_data_layer_server.models.run_sparql_query_response_content import RunSparqlQueryResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of RunSparqlQueryResponseContent from a JSON string
run_sparql_query_response_content_instance = RunSparqlQueryResponseContent.from_json(json)
# print the JSON string representation of the object
print(RunSparqlQueryResponseContent.to_json())

# convert the object into a dict
run_sparql_query_response_content_dict = run_sparql_query_response_content_instance.to_dict()
# create an instance of RunSparqlQueryResponseContent from a dict
run_sparql_query_response_content_from_dict = RunSparqlQueryResponseContent.from_dict(run_sparql_query_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


