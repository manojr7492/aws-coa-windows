# MetricSparqlBody

A raw SPARQL metric's body. `query` is withheld without `viewOntology`.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**query** | **str** | The SPARQL SELECT query, run as written. | [optional] 
**data_source_id** | **str** | Data source identifier reference. | 

## Example

```python
from coa_control_plane_server.models.metric_sparql_body import MetricSparqlBody

# TODO update the JSON string below
json = "{}"
# create an instance of MetricSparqlBody from a JSON string
metric_sparql_body_instance = MetricSparqlBody.from_json(json)
# print the JSON string representation of the object
print(MetricSparqlBody.to_json())

# convert the object into a dict
metric_sparql_body_dict = metric_sparql_body_instance.to_dict()
# create an instance of MetricSparqlBody from a dict
metric_sparql_body_from_dict = MetricSparqlBody.from_dict(metric_sparql_body_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


